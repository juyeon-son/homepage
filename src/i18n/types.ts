export type Locale = "ko" | "en" | "zh";

export interface NavItem {
  label: string;
  href: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  department: string;
  year: string;
  thesis?: string;
}

export interface CareerItem {
  period: string;
  title: string;
  organization: string;
  current?: boolean;
}

export interface ResearchArea {
  title: string;
  description: string;
}

export interface PublicationItem {
  year: string;
  title: string;
  journal: string;
}

export interface ActivityItem {
  period: string;
  role: string;
  organization: string;
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: NavItem[];
  hero: {
    affiliation: string;
    name: string;
    title: string;
    description: string;
  };
  about: {
    heading: string;
    content: string;
  };
  education: {
    heading: string;
    thesisLabel: string;
    items: EducationItem[];
  };
  career: {
    heading: string;
    items: CareerItem[];
  };
  research: {
    heading: string;
    items: ResearchArea[];
  };
  publications: {
    heading: string;
    items: PublicationItem[];
  };
  activities: {
    heading: string;
    items: ActivityItem[];
  };
  contact: {
    heading: string;
    labInfo: string;
    affiliation: string;
    affiliationValue: string;
    email: string;
    phone: string;
    fax: string;
    directions: string;
    address: string;
  };
  footer: {
    copyright: string;
  };
}
