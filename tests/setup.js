// Mock global APIs
window.URL.createObjectURL = jest.fn();
global.Worker = class {
  constructor(stringUrl) {
    this.url = stringUrl;
    this.onmessage = null;
    this.onerror = null;
  }

  postMessage(msg) {
    // Simulate worker processing
    setTimeout(() => {
      if(this.onmessage) {
        this.onmessage({data: {status: 'success', result: 102334155, time: 100}});
      }
    }, 10);
  }

  terminate() {}
};