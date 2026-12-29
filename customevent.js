import events from 'events';
import {eventEmitter} from 'events';

const eventEmitter = new events.EventEmitter();

eventEmitter.on("login", (data) => {
    console.log('Custom event triggered:', data);
});



eventEmitter.emit('login', { key: 'value' });




