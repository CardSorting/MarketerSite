// Import the embedded documentation content
import { docsContent as embeddedDocsContent } from './docs-content';

// Documentation content - embedded directly for static deployment
export const docsContent: Record<string, string> = embeddedDocsContent;

const getFallbackContent = (section: string): string => {
  return `# ${section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}

Documentation content for this section is being loaded...`;
};

// Documentation is now loaded from embedded content

export const getDocContent = (section: string, subsection?: string): string => {
  const content = docsContent[section];
  if (!content) {
    return `# ${section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}

This is the documentation content for ${subsection || section}.

## Overview

Documentation content is being loaded...

## Getting Started

To get started with this section, please wait for the content to load or check back later.

## Next Steps

Continue exploring the documentation to learn more about the features.`;
  }
  return content;
};

export const searchDocs = (query: string): string[] => {
  const results: string[] = [];
  const searchTerm = query.toLowerCase();
  
  Object.entries(docsContent).forEach(([section, content]) => {
    if (content.toLowerCase().includes(searchTerm)) {
      results.push(section);
    }
  });
  
  return results;
};
