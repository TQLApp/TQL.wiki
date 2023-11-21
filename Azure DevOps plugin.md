The Azure DevOps plugin provides access to the following Azure DevOps resources:

- Backlogs and work items in a backlog.
- Boards and work items in a board.
- Dashboards.
- Pipelines.
- Queries.
- Repositories and files in a repository.
- Work items.

Besides this, you can also create new items from the tool using the Azure New option. This can create:

- Work items.
- Queries.

# Configuration

Use the configuration screen to setup Azure DevOps environments.

![](Images/Azure%20DevOps%20configuration.png)

You can setup multiple environments if you have access to more than one, e.g. your company and your personal Azure DevOps environment.

To setup access to an Azure DevOps environment, you have to give it a name and a URL. The name is used to disambiguate multiple environments. It'll be appended to the search category, e.g. "Azure Board (pvginkel)". This is only done if you have access to more than one environment.

When you start a search, you'll be asked to authenticate with Azure DevOps. The following screen will pop up:

![](Images/Azure%20DevOps%20authentication.png)

Click OK to enter your credentials. Note that if you have access to more than one Azure DevOps environment, that you enter the right credentials. This dialog will show what environment requires your credentials.