export type NavigationItem = {
    label: string;
    href: string;
    published?: boolean;
  };
  
  export type NavigationGroup = {
    id: string;
    label: string;
    items: NavigationItem[];
  };
  
  export const navigation: NavigationGroup[] = [
    {
      id: "lab",
      label: "Lab",
      items: [
        { label: "Research & Development", href: "/lab" },
        { label: "Atlas", href: "/atlas" },
      ],
    },
    {
      id: "b2b",
      label: "B2B",
      items: [
        { label: "PR & Content Production", href: "/pr" },
        { label: "Business Solutions", href: "/services" },
        { label: "Data Collection & Monitoring", href: "/services/data-collection" },
        { label: "Multilingual Content", href: "/services/multilingual-content" },
        { label: "Brand Support", href: "/brands" },
      ],
    },
    {
      id: "b2c",
      label: "B2C",
      items: [
      { label: "Games", href: "/games" },
        { label: "AssetPicker", href: "/brands/assetpicker" },
        { label: "Dustie", href: "/brands/dustie" },
        { label: "Workspace", href: "/workspace" },
        { label: "Real Estate Toolkit", href: "/workspace/real-estate-toolkit" },
        { label: "ASSIST", href: "/workspace/assist" },
      ],
    },
    {
      id: "resources",
      label: "Resources",
      items: [
        { label: "Public API", href: "/api" },
        { label: "Data", href: "/data" },
        { label: "Library", href: "/library" },
        { label: "Insights", href: "/insights" },
        { label: "Open Source", href: "/open-source" },
      ],
    },
    {
      id: "company",
      label: "Company",
      items: [
        { label: "About DustyDraft", href: "/about" },
        { label: "About Draft", href: "/company" },
        { label: "Support", href: "/support" },
      ],
    },
  ];
  
  export const visibleNavigation = navigation
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.published !== false),
    }))
    .filter((group) => group.items.length > 0);
  