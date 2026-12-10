/** Client bundle entry: exposes the Lore Lens plugin factory to the DSH module loader. */
import { createPlugin } from './app.js';

export const plugin = createPlugin();
