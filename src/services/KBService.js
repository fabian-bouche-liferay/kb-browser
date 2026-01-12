import ApiService from './ApiService';

class KBService {

    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    getFoldersBySite(groupId, page, pageSize) {

        return ApiService.makeCall(this.baseURL + `/o/headless-delivery/v1.0/sites/${groupId}/knowledge-base-folders?fields=id%2Cname%2CnumberOfKnowledgeBaseArticles%2CnumberOfKnowledgeBaseFolders&page=${page}&pageSize=${pageSize}`, "GET")
            .then(data => {
                return data;
            }
        );
    }

    getFoldersByFolder(folderId, page, pageSize) {

        return ApiService.makeCall(this.baseURL + `/o/headless-delivery/v1.0/knowledge-base-folders/${folderId}/knowledge-base-folders?fields=id%2Cname%2CnumberOfKnowledgeBaseArticles%2CnumberOfKnowledgeBaseFolders&page=${page}&pageSize=${pageSize}`, "GET")
            .then(data => {
                return data;
            }
        );
    }


    getArticles(folderId, page, pageSize) {

        return ApiService.makeCall(this.baseURL + `/o/headless-delivery/v1.0/knowledge-base-folders/${folderId}/knowledge-base-articles?fields=id%2Cname&page=${page}&pageSize=${pageSize}`, "GET")
            .then(data => {
                return data;
            }
        );
    }
    

}

export default KBService;