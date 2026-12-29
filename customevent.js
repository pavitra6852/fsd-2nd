import events from 'events';
import {eventEmitter} from 'events';

const eventEmitter = new events.EventEmitter();



eventEmitter.emit('login', { key: 'value' });




