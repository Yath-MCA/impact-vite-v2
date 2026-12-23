export class WorkflowEngine {
  constructor(workflowTree = null) {
    this.workflowTree = workflowTree;
  }

  getAllowedTransitions(currentState, role) {
    if (!this.workflowTree?.children) return [];
    const stateNode = this.workflowTree.children.find(
      (n) => n.tag === 'state' && n.attrs.id === currentState
    );
    if (!stateNode) return [];
    return stateNode.children
      .filter((t) => t.tag === 'transition')
      .filter((t) => {
        const roles = (t.attrs.roles || '').split(',').map((r) => r.trim());
        return roles.includes(role);
      })
      .map((t) => ({
        to: t.attrs.to,
        action: t.attrs.action,
      }));
  }
}
