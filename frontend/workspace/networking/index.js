import config from './model.js';
import metrics from './metrics.js';
import decorate from './details.js';
import { start } from '../engine.js';
config.validate = record => {
    if (record.followup && record.followup < record.date) {
        throw new Error('Follow-up date cannot precede the interaction.');
    }
};
start(config, metrics, decorate);
