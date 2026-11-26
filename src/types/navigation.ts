export interface NavLink {
  label: string;
  href: string;
  badge?: string;
}

export interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
  iconName?: string;
  category: "Design & Branding" | "Vector & Production" | "Embroidery" | "Digital & Marketing";
}

export interface NavigationCategoryGroup {
  category: "Design & Branding" | "Vector & Production" | "Embroidery" | "Digital & Marketing";
  tagline: string;
  items: NavDropdownItem[];
}

export interface NavigationSection {
  title: string;
  links: NavLink[];
}

export interface NavigationStructure {
  mainNav: (NavLink | { label: string; href: string; categories: NavigationCategoryGroup[] })[];
  servicesNav: NavDropdownItem[];
  footerSections: NavigationSection[];
  legalNav: NavLink[];
}
