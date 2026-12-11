var HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin')

const path = require('path');

module.exports = {
  mode: 'production',
  entry: './src/game.ts',
  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, '../dist'),
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js']
  },
  module: {	  
      rules: [
		  { 
			  test: /\.tsx?$/, 
			  loader: 'ts-loader' 
		  },
          {
              // deploys images referenced in html file
              test: /\.html$/,
              use: {
                  loader: "html-loader",
                  options: {
                      minimize: false,
                      esModule: false,
                  }
              }
          },
          {
              test: /\.(json|png|svg|jpe?g|gif)$/,
              use: [
                  {
                      loader: "file-loader",
                      options: {
                          esModule: false,
                          name: "[name].[ext]",
                          outputPath: "images/"
                      }
                  },
              ]
          },
      ]
  },
  plugins: [
    new HtmlWebpackPlugin({
        template: './src/index.html',
        inject: true,
    }),
	new CopyWebpackPlugin([
      { from: 'src/assets', to: 'assets' },
      { from: 'src/favicon.ico', to: '' }
    ])
  ]
};
