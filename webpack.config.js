const path = require("node:path");

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
  },
  devServer: {
    // webpack-dev-server 4.x では `contentBase` の代わりに `static.directory` を使います
    static: {
      directory: path.resolve(__dirname, "dist"),
    },
    // 追加オプション例: ポート変更やホットリロード
    // port: 9000,
    // hot: true,
  },
  module:{
    rules:[
        {
            test: /\.js$/ ,
            use:[
                {
                    loader: "babel-loader",
                    options: {
                        presets: ["@babel/react"],
                    },
                },
            ],
        },
    ],

  },
};