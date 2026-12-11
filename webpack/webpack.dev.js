const merge = require('webpack-merge')
const common = require('./webpack.common')

const dev = {
  mode: 'development',
  devServer: {    
    host: '0.0.0.0',
    compress: false    
  }
}

module.exports = merge(common, dev)
