import config from './model.js';
import metrics from './metrics.js';
import decorate from './details.js';
import { start } from '../engine.js';
start(config, metrics, decorate);
