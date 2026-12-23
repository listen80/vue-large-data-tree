module.exports = {
    publicPath: './',
    productionSourceMap: false,
    configureWebpack: {
        // Vue 运行时走外链 CDN，不打进 vendor 包
        externals: {
            vue: 'Vue'
        }
    }
}
