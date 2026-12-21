# Experimental APIs

Look for `@experimental` on methods, parameters and models. These contracts can change or disappear in a minor release when Atlassian changes the API. Pin a version and run integration tests before upgrading. Existing stable methods marked `@deprecated` remain in 3.x. New clients omit operations that Atlassian already deprecated.
