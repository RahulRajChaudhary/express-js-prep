// Event Module

const EventEmitter = require('events'); // is constructor function
const emitter = new EventEmitter();

// Register a listener
// on() method is used to register a listener on(eventName, callbackMethod)

emitter.on('messageLogged', (arg) => {
  console.log('Listener called', arg);
});

// Raise an event
// emit(eventName, arg1, arg2, ...) method is used to raise an event
emitter.emit('messageLogged', { id: 1, url: 'http://google.com', name: 'Rahul' });


// task with multiple users event and tell how much time event took placed and make file to log it in another file all event logs
emitter.on('userLoggedIn', (user) => {
  console.log(`User logged in: ${user.userId} and name is: ${user.userName}`);
});

emitter.emit('userLoggedIn', { userId: 1, userName: 'Rahul' });

emitter.on('userLoggedOut', (user) => {
  console.log(`User logged out: ${user.userId} and name is: ${user.userName}`);
});

emitter.emit('userLoggedOut', { userId: 1, userName: 'Rahul' });
 




