The GitHub plugin provides access to the following Azure DevOps resources:

- Gists.
- Issues.
- Pull Requests.
- Repositories.
- Users.

# Configuration

Use the configuration screen to setup GitHub environments.

![](Images/GitHub%20configuration.png)

You can setup connections to multiple environments if you have access to more than one.

Click **Add** to add a new connection.

![](Images/GitHub%20edit%20connection.png)

To setup a GitHub account, you just need to provide a name. The name is used to disambiguate multiple environments. It'll be appended to the search category, e.g. "GitHub Issue (pvginkel)". This is only done if you have access to more than one environment.

When you start a search, you'll be asked to authenticate with GitHub. The following screen will pop up:

![](Images/GitHub%20authentication.png)

Click OK to enter your credentials. Note that if you have access to more than one GitHub environment, that you enter the right credentials.

When you click OK, the following screen will pop up:

![](Images/GitHub%20device%20code.png)

TQL uses the device code authentication mechanism:

- Click on the copy button. This will copy the device code onto the clipboard.
  
- Open the **Open Device Activation Page** button.
  
- Paste the device code:
  
  ![](Images/GitHub%20device%20activation.png)

- Click **Continue**. The following page will show:
  
  ![](Images/GitHub%20authorize.png)

- Decide which organizations you want to give TQL access to if you have any that require you to grant access. Then, scroll down and click **Authorize (yourself)**:
  
  ![](Images/GitHub%20authorize%20confirmation.png)