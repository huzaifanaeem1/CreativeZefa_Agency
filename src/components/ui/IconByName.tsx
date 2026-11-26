import React from "react";
import * as LucideIcons from "lucide-react";

interface IconByNameProps extends LucideIcons.LucideProps {
  name: string;
}

export const IconByName: React.FC<IconByNameProps> = ({ name, ...props }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (LucideIcons as any)[name] || LucideIcons.Sparkles;
  return <IconComponent {...props} />;
};
