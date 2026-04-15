import { create } from "zustand";

interface UiState {
    searchQuery: string;
    sortBy: string;
    activeTab: string;

    setSearchQuery: (query: string) => void;
    setSortBy: (sort: string) => void;
    setActiveTab: (tab: string) => void;
}

const useUiStore = create<UiState>((set) => ({
    searchQuery: '',
    sortBy: 'title',
    activeTab: 'search',

    setSearchQuery: (query) => set({ searchQuery: query }),
    setSortBy: (sort) => set({ sortBy: sort }),
    setActiveTab: (tab) => set({ activeTab: tab }),
}));

export default useUiStore;
