// Tracks the current session and the most recent workspace refresh.
export class RequestGeneration {
  private session = 0
  private workspace = 0

  invalidateSession(): void {
    this.session += 1
    this.workspace += 1
  }

  currentSession(): number {
    return this.session
  }

  isCurrentSession(session: number): boolean {
    return session === this.session
  }

  beginWorkspace(): number {
    return ++this.workspace
  }

  isCurrentWorkspace(workspace: number): boolean {
    return workspace === this.workspace
  }
}

// Invalidates in-flight account operations when another tab changes identity.
export class SessionEpoch {
  private value = 0
  current(): number { return this.value }
  invalidate(): void { this.value++ }
  isCurrent(value: number): boolean { return value === this.value }
}
