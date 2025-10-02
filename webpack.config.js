const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");
const deps = require("./package.json").dependencies;

module.exports = {
    mode: "development",
    devServer: {
        port: 3003,
        historyApiFallback: true,
    },
    entry: "./src/index",
    output: { publicPath: "auto",clean:true },
    resolve: { extensions: [".tsx", ".ts", ".js"] },
   
     module: {
    rules: [{ test: /\.tsx?$/, exclude: /node_modules/, use: "ts-loader" }],
  },
    plugins: [
        new ModuleFederationPlugin({
            name: "reportingApp",
            filename: "remoteEntry.js",
            exposes: {
                "./ReportDashboard": "./src/components/ReportDashboard",
                 "./pluginMeta": "./src/pluginMeta",
            },
            shared: {
             
                 react: { singleton: true, requiredVersion: deps.react, eager: false, import: "react" },
                
                  "react-dom": { singleton: true, requiredVersion: deps["react-dom"], eager: false, import: "react-dom" },
                "@mui/material": { singleton: true, requiredVersion: deps["@mui/material"] },
                "chart.js": { singleton: true, requiredVersion: deps["chart.js"] },
                "react-chartjs-2": { singleton: true, requiredVersion: deps["react-chartjs-2"] },
                "@reduxjs/toolkit": { singleton: true, requiredVersion: deps["@reduxjs/toolkit"] },
                "react-redux": { singleton: true, requiredVersion: deps["react-redux"] }
            }
        }),
        new HtmlWebpackPlugin({ template: "./public/index.html" }),
    ],
};
