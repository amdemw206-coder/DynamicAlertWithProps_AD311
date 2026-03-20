import { AlertButton } from './AlertButton'

export function Toolbar(){
    const buttons = [
    { id: 1, message: 'Downloading!', children: 'Download File' },
    { id: 2, message: 'Sharing!', children: 'Share Document' },
    { id: 3, message: 'Uploading!', children: 'Upload File' },
    { id: 4, message: 'Playing!', children: 'Play File' }
    ];
        return(
            <div className="toolbar" style={{ display: 'flex', gap: '10px', padding: '10px', backgroundColor: '#f4f4f4' }}>
              <ul>
                {buttons.map(list => (
                    <li key={list.id}>
                        <AlertButton message = {list.message}>
                            {list.children}
                        </AlertButton>
                    </li>
                ))}

              </ul>
            </div>
        )
    }