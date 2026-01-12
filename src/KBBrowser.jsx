import React, { useCallback, useEffect, useState } from 'react';
import KBService from './services/KBService';

function KBBrowser({ baseUrl }) {
    
    const [ kbService, setKbService ] = useState(null);

    const [ folders, setFolders ] = useState( [] );

    useEffect(() => {

        setKbService(new KBService(baseUrl));

    }, [ baseUrl ])

    useEffect(() => {

        if(kbService != null) {

            kbService.getFoldersBySite(window.Liferay.ThemeDisplay.getSiteGroupId(), 1, 20)
                .then(data => {

                    data.items.forEach(item => {

                        

                    });

                });

        }

    }, [ kbService ])

    return (
        <div>
            Hello World!
        </div>
    );
}

export default KBBrowser;

/*

http://localhost:8080/o/headless-delivery/v1.0/sites/20126
http://localhost:8080/o/headless-delivery/v1.0/sites/20126?fields=id%2Cname%2CnumberOfKnowledgeBaseArticles%2CnumberOfKnowledgeBaseFolders&page=1&pageSize=20

*/