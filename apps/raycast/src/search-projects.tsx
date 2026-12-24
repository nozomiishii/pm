import {
  Action,
  ActionPanel,
  getPreferenceValues,
  Icon,
  List,
  openExtensionPreferences,
} from "@raycast/api";
import { loadProjects } from "./load-projects.js";
import { openInGrokBuild } from "./open-in-grok-build.js";

interface Preferences {
  projectsPath?: string;
}

export default function SearchProjectsCommand() {
  const { projectsPath } = getPreferenceValues<Preferences>();
  const { error, projects } = loadProjects(projectsPath);

  return (
    <List searchBarPlaceholder="Search projects...">
      {error ? (
        <List.EmptyView
          actions={
            <ActionPanel>
              <Action
                icon={Icon.Gear}
                onAction={() => {
                  void openExtensionPreferences();
                }}
                title="Open Extension Preferences"
              />
            </ActionPanel>
          }
          description={error}
          icon={Icon.ExclamationMark}
          title="Could not load projects.json"
        />
      ) : (
        projects.map((project) => (
          <List.Item
            actions={
              <ActionPanel>
                <Action
                  icon={Icon.Code}
                  onAction={() => {
                    void openInGrokBuild(project.expandedPath);
                  }}
                  title="Open in Grok Build"
                />
                <Action
                  icon={Icon.Gear}
                  onAction={() => {
                    void openExtensionPreferences();
                  }}
                  title="Open Extension Preferences"
                />
              </ActionPanel>
            }
            icon={project.emoji ?? Icon.Folder}
            key={project.id}
            subtitle={project.subtitle}
            title={project.title}
          />
        ))
      )}
    </List>
  );
}
