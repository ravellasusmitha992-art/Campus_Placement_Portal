import config from './model.js';
import metrics from './metrics.js';
import decorate from './details.js';
import { start } from '../engine.js';
config.validate = record => {
    for (const key of ['repo','demo']) {
        if (record[key] && !['http:', 'https:'].includes(new URL(record[key]).protocol)) {
            throw new Error('Use an HTTP or HTTPS project URL.');
        }
    }
};
start(config, metrics, decorate);
