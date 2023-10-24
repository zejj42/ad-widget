import ApiBase from "../base/ApiBase.js";

export class TestApi extends ApiBase {
  constructor() {
    super({
      name: "TEST_API",
      baseUrl: "recommendations.get",
      appType: "desktop",
      apiKey: "REMOVED",
      count: 10,
      listProperty: "list",
      typeProperty: "origin",
    });
  }

  map(apiData) {
    return {
      thumbnail: apiData.thumbnail[0].url,
      caption: apiData.name,
      source: apiData.branding,
      url: apiData.url,
    };
  }
}
