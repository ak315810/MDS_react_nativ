import { useCallback, useEffect, useState } from 'react';
import { SyncQueueItem } from '../services/syncTypes';
import { getQueue, processQueue } from '../services/syncQueue';

export function useSyncStatus() {
    const [queue, setQueue] = useState<SyncQueueItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    // stable, so screens can list it as an effect dependency without re-running every render
    const refreshQueue = useCallback(async (): Promise<void> => {
        const data = await getQueue();
        setQueue(data);
        setLoading(false);
        }, []);

    useEffect(() => {
        getQueue().then((data) => { setQueue(data); setLoading(false); });

        const timer = setInterval(async() => {
            await processQueue();
            await refreshQueue();
        }, 5000);

        return() => clearInterval(timer);
    }, [refreshQueue]);

    return {queue, loading, refreshQueue};
    }