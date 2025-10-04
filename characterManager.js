export class CharacterManager {
    constructor() {
        this.characters = new Map();
    }

    normalizeCharacterName(name) {
        // Remove diacritics and special characters
        return String(name)
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
            .replace(/[^a-zA-Z0-9\s-]/g, ''); // Remove other special chars
    }

    getCharacterImage(characterName, emotion = null) {
        const normalizedName = this.normalizeCharacterName(characterName);
        const folderName = this.toTitleCase(normalizedName);
        const fileName = normalizedName.toLowerCase();
        const basePath = `/Hades-2/${folderName}/${fileName}.webp`;
        if (!emotion) return basePath;
        const normalized = String(emotion).toLowerCase().replace(/\s+/g, '-');
        const available = this.getAvailableEmotions(normalizedName).map(e => e.toLowerCase());
        if (!available.includes(normalized)) return basePath;
        return `/Hades-2/${folderName}/${fileName}-${normalized}.webp`;
    }

    getAvailableEmotions(characterName) {
        // Normalize the character name for lookup
        const normalizedName = this.normalizeCharacterName(characterName).toLowerCase();
        
        // This would be populated based on available images
        // For now, return common emotions based on the asset list
        const emotions = {
            'melinoe': ['casual', 'proud', 'intense', 'empathetic', 'hesitant', 'pleased', 'vulnerable'],
            'hades': ['restored', 'restored-averted'],
            'chronos': ['pained', 'averted', 'intense'],
            'echo': ['smile'],
            'icarus': ['flushed', 'unsure', 'pleased'],
            'prometheus': ['defeated'],
            'circe': ['serious'],
            'nemesis': ['flustered'],
            'narcissus': ['eyes-closed'],
            'eris': ['fired-up', 'unsure'],
            'moros': ['pleased'],
            'odysseus': ['thoughtful']
        };
        
        return emotions[normalizedName] || [];
    }

    toTitleCase(name) {
        const s = String(name).toLowerCase();
        return s.charAt(0).toUpperCase() + s.slice(1);
    }
}