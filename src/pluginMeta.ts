export interface PluginRoute {
  path: string;                 
  component: string;           
  permissions?: string[];      
  navLabel?: string;           
  exact?: boolean;
}

export interface PluginMeta {
  name: string;                 
  remoteName?: string;         
  routes: PluginRoute[];
}

export const pluginMeta: PluginMeta = {
  name: "Reporting",
  routes: [
    {
      path: "/reportDashboard",
      component: "./ReportDashboard",
      permissions: ["admin"],
      navLabel: "Reporting",
      exact: true
    }
  ],
};

export default pluginMeta;
