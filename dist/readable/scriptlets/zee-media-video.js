// ubo-resources: name=zee-media-video.js
// ubo-resources: kind=template

function zeeMediaVideo() {
    const checkNow = ( ) => {
        if ( self.KalturaPlayer?.setup && typeof self.invokeVideoPlayer === 'function' ) {
            return self.invokeVideoPlayer(self.adTagUrlValue || '');
        }
        checkLater();
    };
    const checkLater = self.setTimeout.bind(null, checkNow, 150);
    checkLater();
}