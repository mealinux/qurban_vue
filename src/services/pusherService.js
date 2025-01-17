import Pusher from 'pusher-js';

class PusherService {
  constructor() {
    this.pusher = null;
    this.channels = {};
  }

  initialize(appKey, options) {
    if (!this.pusher) {
      this.pusher = new Pusher(appKey, options);
    }
  }

  subscribe(channelName, eventName, callback) {
    if (!this.channels[channelName]) {
      this.channels[channelName] = this.pusher.subscribe(channelName);
    }

    this.channels[channelName].bind(eventName, callback);
  }

  unsubscribe(channelName) {
    if (this.channels[channelName]) {
      this.pusher.unsubscribe(channelName);
      delete this.channels[channelName];
    }
  }
}

const pusherService = new PusherService();
export default pusherService;
