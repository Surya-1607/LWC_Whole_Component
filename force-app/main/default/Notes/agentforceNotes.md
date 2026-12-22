# Agentforce Not Available in Utility Items

If **Agentforce** is not available in **Utility Items**, there are a few common reasons:

## 1. Agentforce Is Not Enabled

Verify that Agentforce is enabled:

- Go to **Setup → Agentforce Agents**
- If you don't see this menu, enable:
  - Einstein Generative AI
  - Agentforce
  - Required licenses

---

## 2. Missing Agentforce License

Check that your user has:

- Agentforce User permission set license
- Required permission sets such as:
  - Agentforce User
  - Agentforce Service Agent User (depending on your implementation)

Navigation:

**Setup → Users → [Your User] → Permission Set Assignments**

---

## 3. Unsupported Salesforce Edition or Release

Agentforce Utility Item is available only in supported orgs with the required licenses.

If you are working in a Sandbox or UAT org without Agentforce licenses, the utility item will not appear.

---

## 4. Add Agentforce Through Lightning App Builder

In newer Salesforce releases, you may not find **Agentforce** directly under Utility Items.

Try the following:

1. Open the Lightning App.
2. Open **Lightning App Builder** for the relevant app/page.
3. Search for components such as:
   - Agentforce
   - Einstein Copilot
   - Agent Action Bar
   - AI Assistant

Depending on your Salesforce release, the component name may differ.

---

## 5. Agentforce Deployment Not Created

Check the following:

**Setup → Agentforce Agents → Your Agent**

Ensure:

- Agent is **Activated**
- Agent has a **Deployment**
- Deployment is assigned to the intended users

Without a deployment, the agent will not appear in the UI.

---

## 6. Using an Older Einstein Copilot Setup

If your org was configured before the Agentforce rebranding, look for:

- Einstein Copilot
- Copilot for Service
- Copilot Actions

instead of **Agentforce**.

---

## Quick Troubleshooting Checklist

- [ ] Agentforce feature enabled
- [ ] Agentforce license assigned
- [ ] Required permission sets assigned
- [ ] Agent activated
- [ ] Deployment created
- [ ] Deployment assigned to users
- [ ] Lightning App Builder checked for Agentforce/Copilot components
- [ ] Org has appropriate Agentforce licenses

---

## Information to Collect for Further Investigation

Please provide:

1. Salesforce edition (Enterprise, Unlimited, etc.)
2. Cloud being used (Sales Cloud, Service Cloud, Field Service)
3. Whether **Setup → Agentforce Agents** is visible
4. Whether the agent has an active deployment
5. Whether the Agentforce license is assigned to your user

This will help determine whether the issue is related to licensing, deployment, permissions, or UI configuration.