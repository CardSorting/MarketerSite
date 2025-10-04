import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { 
  BookOpen, 
  Search, 
  ChevronRight, 
  FileText, 
  Code, 
  Database, 
  Settings, 
  Zap,
  Shield,
  Monitor,
  Bug,
  ArrowLeft
} from "lucide-react";

interface DocSection {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  content?: string;
  subsections?: DocSubsection[];
}

interface DocSubsection {
  id: string;
  title: string;
  description: string;
}

const docSections: DocSection[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Basic setup and configuration",
    icon: <BookOpen className="w-4 h-4" />,
    subsections: [
      { id: "installation", title: "Installation", description: "Install Noormme package" },
      { id: "basic-setup", title: "Basic Setup", description: "Database configuration" },
      { id: "configuration", title: "Configuration", description: "Connection and optimization settings" },
      { id: "health-monitoring", title: "Health Monitoring", description: "Database health checks" }
    ]
  },
  {
    id: "repository-pattern",
    title: "Repository Pattern",
    description: "Clean, type-safe database operations",
    icon: <Database className="w-4 h-4" />,
    subsections: [
      { id: "basic-usage", title: "Basic Usage", description: "CRUD operations" },
      { id: "custom-finders", title: "Custom Finders", description: "Email, name, and ID-based queries" },
      { id: "real-world-examples", title: "Real-World Examples", description: "User management and RBAC" },
      { id: "best-practices", title: "Best Practices", description: "Type safety and caching" }
    ]
  },
  {
    id: "kysely-integration",
    title: "Kysely Integration",
    description: "Complex queries with full type safety",
    icon: <Code className="w-4 h-4" />,
    subsections: [
      { id: "complex-queries", title: "Complex Queries", description: "Joins and advanced SQL" },
      { id: "transactions", title: "Transactions", description: "Multi-operation transactions" },
      { id: "type-safety", title: "Type Safety", description: "Full TypeScript support" }
    ]
  },
  {
    id: "production-features",
    title: "Production Features",
    description: "Health checks, monitoring, optimization",
    icon: <Monitor className="w-4 h-4" />,
    subsections: [
      { id: "performance-optimization", title: "Performance Optimization", description: "Caching and SQLite tuning" },
      { id: "health-checks", title: "Health Checks", description: "Database monitoring" },
      { id: "connection-pooling", title: "Connection Pooling", description: "Connection management" }
    ]
  },
  {
    id: "real-world-examples",
    title: "Real-World Examples",
    description: "Authentication, RBAC, caching examples",
    icon: <Shield className="w-4 h-4" />,
    subsections: [
      { id: "authentication", title: "Authentication", description: "NextAuth integration" },
      { id: "rbac-system", title: "RBAC System", description: "Role-based access control" },
      { id: "caching-strategy", title: "Caching Strategy", description: "Intelligent caching patterns" }
    ]
  },
  {
    id: "configuration-reference",
    title: "Configuration Reference",
    description: "Complete configuration options",
    icon: <Settings className="w-4 h-4" />,
    subsections: [
      { id: "connection-settings", title: "Connection Settings", description: "Database connection options" },
      { id: "automation-features", title: "Automation Features", description: "Auto-optimization settings" },
      { id: "performance-settings", title: "Performance Settings", description: "Caching and optimization" }
    ]
  },
  {
    id: "api-reference",
    title: "API Reference",
    description: "Full API documentation",
    icon: <FileText className="w-4 h-4" />,
    subsections: [
      { id: "repository-methods", title: "Repository Methods", description: "CRUD and custom finders" },
      { id: "kysely-methods", title: "Kysely Methods", description: "Query builder methods" },
      { id: "utility-functions", title: "Utility Functions", description: "Helper functions" }
    ]
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description: "Common issues and solutions",
    icon: <Bug className="w-4 h-4" />,
    subsections: [
      { id: "common-issues", title: "Common Issues", description: "Frequently encountered problems" },
      { id: "performance-issues", title: "Performance Issues", description: "Optimization tips" },
      { id: "migration-issues", title: "Migration Issues", description: "Schema migration problems" }
    ]
  }
];

export default function Documents() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState<string>("getting-started");
  const [selectedSubsection, setSelectedSubsection] = useState<string>("installation");
  const [docContent, setDocContent] = useState<string>("");
  const [allSections, setAllSections] = useState<DocSection[]>(docSections);
  const [searchResults, setSearchResults] = useState<DocSection[]>([]);

  // Enhanced search functionality
  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      // Search through all documentation sections
      const searchPromises = docSections.map(async (section) => {
        try {
          const response = await fetch(`/api/docs/${section.id}/search?q=${encodeURIComponent(query)}`);
          if (response.ok) {
            const content = await response.text();
            const hasMatch = content.toLowerCase().includes(query.toLowerCase());
            return hasMatch ? section : null;
          }
        } catch (error) {
          console.error(`Error searching section ${section.id}:`, error);
        }
        return null;
      });

      const results = await Promise.all(searchPromises);
      const filteredResults = results.filter((result): result is DocSection => result !== null);
      setSearchResults(filteredResults);
    } catch (error) {
      console.error('Error performing search:', error);
      setSearchResults([]);
    }
  };

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      performSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  // Filter sections based on search query
  const filteredSections = searchQuery.trim() 
    ? searchResults 
    : docSections.filter(section =>
        section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        section.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        section.subsections?.some(sub => 
          sub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sub.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );

  // Fetch documentation content
  useEffect(() => {
    const fetchDocContent = async () => {
      try {
        const response = await fetch(`/api/docs/${selectedSection}/${selectedSubsection}`);
        if (response.ok) {
          const content = await response.text();
          setDocContent(content);
        } else {
          // Fallback content for demo
          setDocContent(getFallbackContent(selectedSection, selectedSubsection));
        }
      } catch (error) {
        console.error('Error fetching documentation:', error);
        setDocContent(getFallbackContent(selectedSection, selectedSubsection));
      }
    };

    fetchDocContent();
  }, [selectedSection, selectedSubsection]);

  const getFallbackContent = (section: string, subsection: string): string => {
    // This would be replaced with actual content from the markdown files
    return `# ${subsection.charAt(0).toUpperCase() + subsection.slice(1).replace('-', ' ')}

This is the documentation content for ${subsection} in the ${section} section.

## Overview

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

## Code Example

\`\`\`typescript
import { NOORMME } from 'noormme';

const db = new NOORMME({
  dialect: 'sqlite',
  connection: {
    database: './data/app.db'
  }
});

await db.initialize();
\`\`\`

## Next Steps

Continue to the next section to learn more about Noormme's features.`;
  };

  const handleSectionSelect = (sectionId: string, subsectionId?: string) => {
    setSelectedSection(sectionId);
    if (subsectionId) {
      setSelectedSubsection(subsectionId);
    } else {
      // Select first subsection by default
      const section = docSections.find(s => s.id === sectionId);
      if (section?.subsections?.[0]) {
        setSelectedSubsection(section.subsections[0].id);
      }
    }
  };

  const extractTableOfContents = (content: string) => {
    const lines = content.split('\n');
    const toc: Array<{ id: string; title: string; level: number }> = [];
    
    lines.forEach(line => {
      if (line.startsWith('#')) {
        const level = line.match(/^#+/)?.[0].length || 1;
        const title = line.replace(/^#+\s*/, '');
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        
        if (level <= 3) { // Only include h1, h2, h3
          toc.push({ id, title, level });
        }
      }
    });
    
    return toc;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
          <div>
            <h1 className="text-3xl font-bold gradient-text">Documentation</h1>
            <p className="text-muted-foreground">Complete guide to using Noormme</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Search Docs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  placeholder="Search documentation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mb-4"
                />
                
                <ScrollArea className="h-[600px]">
                  <div className="space-y-2">
                    {filteredSections.map((section) => (
                      <div key={section.id}>
                        <Button
                          variant={selectedSection === section.id ? "default" : "ghost"}
                          className="w-full justify-start text-left h-auto p-2"
                          onClick={() => handleSectionSelect(section.id)}
                        >
                          <div className="flex items-center gap-2 w-full">
                            {section.icon}
                            <div className="flex-1 min-w-0">
                              <div className="font-medium truncate">{section.title}</div>
                              <div className="text-xs text-muted-foreground truncate">
                                {section.description}
                              </div>
                            </div>
                            <ChevronRight className="w-3 h-3 flex-shrink-0" />
                          </div>
                        </Button>
                        
                        {selectedSection === section.id && section.subsections && (
                          <div className="ml-4 mt-2 space-y-1">
                            {section.subsections.map((subsection) => (
                              <Button
                                key={subsection.id}
                                variant={selectedSubsection === subsection.id ? "secondary" : "ghost"}
                                size="sm"
                                className="w-full justify-start text-left h-auto p-2"
                                onClick={() => handleSectionSelect(section.id, subsection.id)}
                              >
                                <div className="flex-1 min-w-0">
                                  <div className="font-medium text-sm truncate">
                                    {subsection.title}
                                  </div>
                                  <div className="text-xs text-muted-foreground truncate">
                                    {subsection.description}
                                  </div>
                                </div>
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {docSections.find(s => s.id === selectedSection)?.icon}
                      {docSections.find(s => s.id === selectedSection)?.title}
                    </CardTitle>
                    <p className="text-muted-foreground text-sm mt-1">
                      {docSections.find(s => s.id === selectedSection)?.description}
                    </p>
                  </div>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    Production Ready
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Table of Contents */}
                {docContent && (
                  <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-primary">
                    <h4 className="font-semibold text-sm text-foreground mb-2">On This Page</h4>
                    <div className="text-xs text-muted-foreground space-y-1">
                      {extractTableOfContents(docContent).map((item, index) => (
                        <div key={index} className={`pl-${item.level * 2}`}>
                          <a 
                            href={`#${item.id}`}
                            className="hover:text-primary transition-colors"
                          >
                            {item.title}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <MarkdownRenderer content={docContent} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
