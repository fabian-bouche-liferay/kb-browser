# Alternative KB Browser

## Create a fragment:

### HTML

```
<kb-browser
						portal-base-url="${themeDisplay.getPortalURL()}"
>
</kb-browser>
```

### Javascript

```
import 'kbBrowserCX';

const browserNode = document.querySelector("#portlet_com_liferay_knowledge_base_web_portlet_DisplayPortlet > div > div > div > div > div.col-md-3");
browserNode.innerHTML = "";
browserNode.appendChild(fragmentElement);
```