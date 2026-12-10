function tokenize(input) {
    const tokens = [];
    let i = 0;
    while (i < input.length) {
        const ch = input[i];
        if (/\s/.test(ch)) {
            i += 1;
            continue;
        }
        if (ch === '(' || ch === '（' || ch === ')' || ch === '）') {
            const close = ch === ')' || ch === '）';
            tokens.push({ type: close ? 'rparen' : 'lparen', value: ch });
            i += 1;
            continue;
        }
        if (ch === '"' || ch === '“') {
            const closing = ch === '"' ? '"' : '”';
            i += 1;
            let value = '';
            while (i < input.length && input[i] !== closing) {
                if (input[i] === '\\' && i + 1 < input.length) {
                    value += input[i + 1];
                    i += 2;
                    continue;
                }
                value += input[i];
                i += 1;
            }
            if (i < input.length)
                i += 1;
            tokens.push({ type: 'phrase', value });
            continue;
        }
        let word = '';
        while (i < input.length &&
            !/\s/.test(input[i]) &&
            input[i] !== '(' &&
            input[i] !== ')' &&
            input[i] !== '"') {
            word += input[i];
            i += 1;
        }
        // key:"quoted value"
        if (word.endsWith(':') && i < input.length && (input[i] === '"' || input[i] === '“')) {
            const closing = input[i] === '"' ? '"' : '”';
            i += 1;
            let value = '';
            while (i < input.length && input[i] !== closing) {
                value += input[i];
                i += 1;
            }
            if (i < input.length)
                i += 1;
            tokens.push({ type: 'word', value: `${word}"${value}"` });
            continue;
        }
        const upper = word.toUpperCase();
        if (upper === 'AND' || upper === '&&')
            tokens.push({ type: 'and', value: word });
        else if (upper === 'OR' || upper === '||')
            tokens.push({ type: 'or', value: word });
        else if (upper === 'NOT' && word === 'NOT')
            tokens.push({ type: 'not', value: word });
        else if (word !== '')
            tokens.push({ type: 'word', value: word });
    }
    return tokens;
}
class Parser {
    tokens;
    index = 0;
    constructor(tokens) {
        this.tokens = tokens;
    }
    parse() {
        if (this.tokens.length === 0)
            return undefined;
        const node = this.parseOr();
        return node;
    }
    peek() {
        return this.tokens[this.index];
    }
    parseOr() {
        const children = [this.parseAnd()];
        while (this.peek()?.type === 'or') {
            this.index += 1;
            if (this.peek() === undefined)
                break;
            children.push(this.parseAnd());
        }
        return children.length === 1 ? children[0] : { kind: 'or', children };
    }
    parseAnd() {
        const children = [];
        while (this.peek() !== undefined && this.peek().type !== 'or' && this.peek().type !== 'rparen') {
            if (this.peek().type === 'and') {
                this.index += 1;
                continue;
            }
            children.push(this.parseUnary());
        }
        if (children.length === 0)
            return { kind: 'term', value: '' };
        return children.length === 1 ? children[0] : { kind: 'and', children };
    }
    parseUnary() {
        const token = this.peek();
        if (token === undefined)
            return { kind: 'term', value: '' };
        if (token.type === 'not') {
            this.index += 1;
            return { kind: 'not', child: this.parseUnary() };
        }
        if (token.type === 'lparen') {
            this.index += 1;
            const node = this.parseOr();
            if (this.peek()?.type === 'rparen')
                this.index += 1;
            return node;
        }
        if (token.type === 'word' || token.type === 'phrase') {
            this.index += 1;
            let value = token.value;
            let negated = false;
            if (token.type === 'word' && value.startsWith('-') && value.length > 1) {
                negated = true;
                value = value.slice(1);
            }
            const colon = value.indexOf(':');
            if (token.type === 'word' && colon > 0) {
                const key = value.slice(0, colon).toLowerCase();
                let val = value.slice(colon + 1);
                if (val.startsWith('"') && val.endsWith('"'))
                    val = val.slice(1, -1);
                if (val !== '') {
                    const node = { kind: 'term', key, value: val };
                    return negated ? { kind: 'not', child: node } : node;
                }
            }
            if (value !== '') {
                const node = { kind: 'term', value };
                return negated ? { kind: 'not', child: node } : node;
            }
            return { kind: 'term', value: '' };
        }
        this.index += 1;
        return { kind: 'term', value: '' };
    }
}
export function parseQuery(input) {
    const tokens = tokenize(input.trim());
    const parser = new Parser(tokens);
    const result = parser.parse();
    if (result !== undefined && isEmptyNode(result))
        return undefined;
    return result;
}
function isEmptyNode(node) {
    if (node.kind === 'term')
        return node.value.trim() === '';
    if (node.kind === 'and' || node.kind === 'or')
        return node.children.every(isEmptyNode);
    return isEmptyNode(node.child);
}
// Normalize state saved by earlier desktop installations, including mixed boolean queries.
export function migrateMailboxFilter(value) {
    return value === 'favorite' || value === 'patch' ? value : 'all';
}
export function migrateQuery(query) {
    if (!/is:(?:"|“)?(?:unread|read)\b/i.test(query))
        return query;
    let removed = false;
    function prune(node) {
        if (node.kind === 'term') {
            if (node.key === 'is' && /^(unread|read)$/i.test(node.value)) {
                removed = true;
                return '';
            }
            const value = node.key
                ? /[\s()“”"]/.test(node.value)
                    ? JSON.stringify(node.value)
                    : node.value
                : JSON.stringify(node.value);
            return (node.key ? node.key + ':' : '') + value;
        }
        if (node.kind === 'not') {
            const value = prune(node.child);
            return value ? 'NOT ' + value : '';
        }
        const children = node.children.map(prune).filter(Boolean);
        return children.length < 2
            ? children[0] || ''
            : '(' + children.join(node.kind === 'and' ? ' AND ' : ' OR ') + ')';
    }
    const ast = parseQuery(query);
    const value = ast ? prune(ast) : '';
    return removed ? value : query;
}
