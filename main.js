import { CharacterManager } from './characterManager.js';
import { DialogueGenerator } from './dialogueGenerator.js';
import { VideoCreator } from './videoCreator.js';

class DialogueApp {
    constructor() {
        this.characterManager = new CharacterManager();
        this.dialogueGenerator = new DialogueGenerator();
        this.videoCreator = new VideoCreator();
        this.characters = [];
        this.currentDialogue = [];
        this.selectedSlots = { 1: null, 2: null };
        this.activeSlot = 1;
        
        this.initializeApp();
    }

    async initializeApp() {
        await this.loadCharacters();
        this.setupEventListeners();
    }

    async loadCharacters() {
        try {
            const response = await fetch('/hades2_characters.updated.json');
            const data = await response.json();
            
            // Flatten the character data
            this.characters = [];
            for (const [category, characterList] of Object.entries(data)) {
                for (const character of characterList) {
                    if (character.name) {
                        this.characters.push({
                            name: character.name,
                            category,
                            ...character
                        });
                    }
                }
            }
            
            this.populateCharacterGrid();
            this.setupCharacterSelection();
        } catch (error) {
            console.error('Error loading characters:', error);
        }
    }

    populateCharacterGrid() {
        const grid = document.getElementById('character-grid');
        grid.innerHTML = '';
        
        this.characters.forEach(character => {
            const portrait = document.createElement('div');
            portrait.className = 'character-portrait';
            portrait.dataset.character = character.name;
            
            const img = document.createElement('img');
            img.src = this.characterManager.getCharacterImage(character.name);
            img.alt = character.name;
            
            const name = document.createElement('div');
            name.className = 'character-name';
            name.textContent = character.name;
            
            portrait.appendChild(img);
            portrait.appendChild(name);
            grid.appendChild(portrait);
        });
    }

    setupCharacterSelection() {
        this.selectedSlots = { 1: null, 2: null };
        this.activeSlot = 1;
        
        // Character portrait clicks
        document.querySelectorAll('.character-portrait').forEach(portrait => {
            portrait.addEventListener('click', () => this.selectCharacter(portrait));
        });
        
        // Slot clicks
        document.querySelectorAll('.character-slot').forEach(slot => {
            slot.addEventListener('click', () => {
                const slotNum = parseInt(slot.dataset.slot);
                this.setActiveSlot(slotNum);
            });
        });
        
        // Set initial active slot
        this.setActiveSlot(1);
    }

    setActiveSlot(slotNum) {
        this.activeSlot = slotNum;
        
        // Update visual indicators
        document.querySelectorAll('.character-slot').forEach(slot => {
            slot.classList.remove('active');
        });
        document.querySelector(`[data-slot="${slotNum}"]`).classList.add('active');
    }

    selectCharacter(portrait) {
        const characterName = portrait.dataset.character;
        const slotNum = this.activeSlot;
        
        // Check if character is already selected in other slot
        const otherSlot = slotNum === 1 ? 2 : 1;
        if (this.selectedSlots[otherSlot] === characterName) {
            return; // Can't select same character in both slots
        }
        
        // Remove from previous selection if exists
        document.querySelectorAll('.character-portrait').forEach(p => {
            if (p.dataset.character === this.selectedSlots[slotNum]) {
                p.classList.remove('selected');
            }
        });
        
        // Select new character
        this.selectedSlots[slotNum] = characterName;
        portrait.classList.add('selected');
        
        // Update slot display
        const slot = document.querySelector(`[data-slot="${slotNum}"]`);
        slot.querySelector('.slot-character').textContent = characterName;
        slot.classList.add('selected');
        
        // Update portrait image with proper aspect ratio
        const slotPortrait = slot.querySelector('.slot-portrait img');
        const characterImage = this.characterManager.getCharacterImage(characterName);
        slotPortrait.src = characterImage;
        slotPortrait.alt = characterName;
        slotPortrait.style.display = 'block';
        
        // Switch to next slot or finish selection
        if (slotNum === 1 && !this.selectedSlots[2]) {
            this.setActiveSlot(2);
        } else if (slotNum === 2 && !this.selectedSlots[1]) {
            this.setActiveSlot(1);
        } else {
            // Both characters selected, make slots non-active
            document.querySelectorAll('.character-slot').forEach(s => {
                s.classList.remove('active');
            });
        }
        
        // Add ready animation
        portrait.classList.add('ready');
        setTimeout(() => portrait.classList.remove('ready'), 600);
    }

    async generateDialogue() {
        const character1Name = this.selectedSlots[1];
        const character2Name = this.selectedSlots[2];
        const prompt = document.getElementById('dialogue-prompt').value;

        if (!character1Name || !character2Name || !prompt) {
            alert('Please select both characters and enter a prompt');
            return;
        }

        const character1 = this.characters.find(c => c.name === character1Name);
        const character2 = this.characters.find(c => c.name === character2Name);

        document.getElementById('loading').classList.remove('hidden');
        document.getElementById('dialogue-container').classList.add('hidden');

        try {
            this.currentDialogue = await this.dialogueGenerator.generate(
                character1,
                character2,
                prompt
            );
            
            this.displayDialogue();
        } catch (error) {
            console.error('Error generating dialogue:', error);
            alert('Error generating dialogue. Please try again.');
        } finally {
            document.getElementById('loading').classList.add('hidden');
        }
    }

    displayDialogue() {
        const dialogueContainer = document.getElementById('dialogue-lines');
        dialogueContainer.innerHTML = '';

        this.currentDialogue.forEach((line, index) => {
            const lineDiv = document.createElement('div');
            lineDiv.className = 'dialogue-line';
            lineDiv.innerHTML = `
                <div class="character-name">${line.character}:</div>
                <div class="dialogue-text">${line.text}</div>
            `;
            dialogueContainer.appendChild(lineDiv);
        });

        document.getElementById('dialogue-container').classList.remove('hidden');
    }

    async createVideoClip() {
        document.getElementById('loading').classList.remove('hidden');
        
        try {
            await this.videoCreator.createVideo(this.currentDialogue);
            document.getElementById('video-container').classList.remove('hidden');
        } catch (error) {
            console.error('Error creating video:', error);
            alert('Error creating video. Please try again.');
        } finally {
            document.getElementById('loading').classList.add('hidden');
        }
    }

    downloadVideo() {
        this.videoCreator.downloadVideo();
    }

    setupEventListeners() {
        document.getElementById('generate-btn').addEventListener('click', () => this.generateDialogue());
        document.getElementById('create-clip-btn').addEventListener('click', () => this.createVideoClip());
        document.getElementById('download-btn').addEventListener('click', () => this.downloadVideo());
    }
}

// Initialize the app
new DialogueApp();