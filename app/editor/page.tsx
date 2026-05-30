"use client"

import { useState } from "react"
import { EditorNavbar } from "@/components/editor/editor-navbar"
import { ProjectSidebar } from "@/components/editor/project-sidebar"
import { EditorDialog } from "@/components/editor/editor-dialog"
import { Button } from "@/components/ui/button"

export default function EditorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <div className="h-screen bg-base text-copy-primary">
      <EditorNavbar
        isSidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      <ProjectSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Canvas placeholder */}
      <main className="pt-12 h-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <p className="text-copy-muted text-sm">Editor canvas</p>
          <Button variant="outline" onClick={() => setDialogOpen(true)}>
            Open dialog demo
          </Button>
        </div>
      </main>

      <EditorDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Dialog title"
        description="This is the reusable dialog pattern. Swap in content and footer actions for each use case."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setDialogOpen(false)}>Confirm</Button>
          </>
        }
      />
    </div>
  )
}
