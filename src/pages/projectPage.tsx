import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { useState } from "react";
import NetworkMap from "@/components/NetworkMap";

import bitMap from "../assets/scada_network_labels_clear.png";
import bitMap2 from "../assets/scada_network_labels_clear.png";
import nodes from "../coordinate";

import type { NetworkMapProps } from "@/components/NetworkMap";

// Project configurations
const projectMapping: Record<string, NetworkMapProps> = {
  "Project A": { imageSrc: bitMap, nodes },
  "Project B": { imageSrc: bitMap2, nodes },
};

export default function MapSwitcher() {
  const projectNames = Object.keys(projectMapping);
  const [currentProject, setCurrentProject] = useState(projectNames[0]);
  const { imageSrc, nodes } = projectMapping[currentProject];

  return (
    <SidebarProvider>
      {/* Fullscreen layout — uses theme colors from index.css */}
      <div className="flex h-screen w-screen bg-background text-foreground overflow-hidden">
        {/* Sidebar */}
        <Sidebar className="w-80 flex-shrink-0 bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="uppercase text-sm tracking-wide px-4 py-3 text-muted-foreground">
                Projects
              </SidebarGroupLabel>

              <SidebarMenu>
                {projectNames.map((name) => (
                  <SidebarMenuItem key={name}>
                    <SidebarMenuButton
                      onClick={() => setCurrentProject(name)}
                      isActive={name === currentProject}
                      className={`w-full text-left px-5 py-3 rounded-md text-base transition-colors duration-150 ${
                        name === currentProject
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }`}
                    >
                      {name}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        {/* Network Map area */}
        <div className="flex-1 bg-card flex items-center justify-center overflow-hidden">
          <NetworkMap imageSrc={imageSrc} nodes={nodes} />
        </div>
      </div>
    </SidebarProvider>
  );
}
