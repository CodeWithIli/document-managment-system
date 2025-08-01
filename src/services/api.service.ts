/**
 * Contains all API base URLs, tokens, and other stuff
 */
class ApiService {
  /**
   * Creates an API URL by concatenating the host URL with the given route
   * @param route - The route to get the full API URL
   * @returns The full API URL
   */
  url = (route: string): string => {
    if (route && route.includes("http")) {
      return route;
    }
    return `${process.env.REACT_APP_API_URL}/${route}`;
  };

  /**
   * Creates a files URL by concatenating the host URL with the given route
   * @param route - The route to get the full files URL
   * @returns The full files URL
   */
  files = (route: string): string => {
    if (route && route.includes("http")) {
      return route;
    }
    return `${process.env.REACT_APP_API_URL}/${route}`;
  };

  /**
   * Gets the static URL
   * @returns The static URL
   */
  getStaticUrl = (): string => process.env.REACT_APP_API_URL || "";
}

export default new ApiService();
