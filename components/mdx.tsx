import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"
import { Step, Steps } from "fumadocs-ui/components/steps"
import { Card, Cards } from "fumadocs-ui/components/card"
import { Callout } from "fumadocs-ui/components/callout"
import { Accordion, Accordions } from "fumadocs-ui/components/accordion"
import { TypeTable } from "fumadocs-ui/components/type-table"
import { File, Folder, Files } from "fumadocs-ui/components/files"
import { ComponentPreview } from "@/components/docs/component-preview"
import { ExampleSection } from "@/components/docs/example-section"
import { FrameworkCard, FrameworkGrid } from "@/components/docs/framework-card"
import { AgentActions, PromptBlock, SkillCommand } from "@/components/marketing/agent-actions"

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Tab,
    Tabs,
    Step,
    Steps,
    Card,
    Cards,
    Callout,
    Accordion,
    Accordions,
    TypeTable,
    File,
    Folder,
    Files,
    ComponentPreview,
    ExampleSection,
    FrameworkCard,
    FrameworkGrid,
    // Inside article text: room above and below, so the buttons don't touch the prompt block.
    AgentActions: (props: { className?: string }) => <AgentActions className="my-6" {...props} />,
    PromptBlock,
    SkillCommand,
    ...components,
  } satisfies MDXComponents
}

export const useMDXComponents = getMDXComponents

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
