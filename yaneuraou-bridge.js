importScripts('yaneuraou.js');

var engineReady = false;
var engineModule = {
    mainScriptUrlOrBlob: new URL('yaneuraou.js', self.location.href).href
};

function forward(line) {
    if (typeof line === 'string') {
        postMessage(line);
    }
}

var ready = YaneuraOu(engineModule);
engineModule.addMessageListener(forward);
ready.then(function () {
    engineModule.FS_createPath('/', 'book', true, true);
    engineModule.FS_createLazyFile(
        '/book',
        'user_book1.db',
        new URL('book/user_book1.db', self.location.href).href,
        true,
        false
    );
    engineReady = true;
    postMessage('engine-ready');
}).catch(function (error) {
    postMessage('engine-error:' + (error && error.message ? error.message : error));
});

onmessage = function (event) {
    if (!engineReady) {
        postMessage('engine-error:engine-not-ready');
        return;
    }
    engineModule.postMessage(String(event.data));
};
