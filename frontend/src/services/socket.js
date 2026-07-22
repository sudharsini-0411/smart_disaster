// Mock socket service for frontend-only application

class MockSocketService {
  constructor() {
    this.connected = false;
    this.listeners = {};
  }

  connect() {
    this.connected = true;
    console.log('Mock socket connected');
    
    // Simulate connection event
    setTimeout(() => {
      this.emit('connect');
    }, 100);
    
    return this;
  }

  disconnect() {
    this.connected = false;
    console.log('Mock socket disconnected');
    this.emit('disconnect');
  }

  on(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => {
        callback(data);
      });
    }
  }

  off(event) {
    if (this.listeners[event]) {
      delete this.listeners[event];
    }
  }

  // Mock real-time notifications
  simulateNotification(type, message) {
    setTimeout(() => {
      this.emit('notification', { type, message, timestamp: new Date() });
    }, 1000);
  }
}

export default new MockSocketService();
