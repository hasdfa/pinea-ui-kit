"use client"

import * as React from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { CopyButton } from "./copy-button"

export function PreviewTabs({
  code,
  codeHtml,
  children,
}: {
  code: string
  codeHtml: string
  children: React.ReactNode
}) {
  return (
    <Tabs defaultValue="preview" className="gap-3">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-3xl border border-border bg-[radial-gradient(120%_80%_at_50%_0%,var(--surface-1),var(--background))] p-6 sm:p-10">
          {children}
        </div>
      </TabsContent>
      <TabsContent value="code">
        <div className="code-block relative max-h-[560px] overflow-auto rounded-3xl border border-border bg-surface-1">
          <CopyButton value={code} className="absolute top-2 right-2" />
          <div dangerouslySetInnerHTML={{ __html: codeHtml }} />
        </div>
      </TabsContent>
    </Tabs>
  )
}
