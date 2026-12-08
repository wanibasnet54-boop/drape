import type { StoreId, StoreInfo } from './types'

export const STORES: Record<StoreId, StoreInfo> = {
  myntra: { id: 'myntra', name: 'Myntra', integration: 'planned' },
  ajio: { id: 'ajio', name: 'Ajio', integration: 'planned' },
  'nykaa-fashion': { id: 'nykaa-fashion', name: 'Nykaa Fashion', integration: 'planned' },
  'tata-cliq': { id: 'tata-cliq', name: 'Tata CLiQ', integration: 'planned' },
}

export const STORE_LIST = Object.values(STORES)
