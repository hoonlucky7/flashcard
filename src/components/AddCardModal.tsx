import React, { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlashcardData } from '../types';

interface AddCardModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (card: Pick<FlashcardData, 'word' | 'meaning' | 'example'>) => void;
}

const AddCardModal: React.FC<AddCardModalProps> = ({ isOpen, onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        word: '',
        meaning: '',
        example: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd(formData);
        setFormData({ word: '', meaning: '', example: '' });
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="modal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="modal-content"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <h2>Add New Card</h2>
                            <button className="btn-close" onClick={onClose}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="add-card-form">
                            <div className="form-group">
                                <label>English Word</label>
                                <input
                                    type="text"
                                    value={formData.word}
                                    onChange={(e) => setFormData({ ...formData, word: e.target.value })}
                                    placeholder="e.g. Serendipity"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Korean Meaning</label>
                                <input
                                    type="text"
                                    value={formData.meaning}
                                    onChange={(e) => setFormData({ ...formData, meaning: e.target.value })}
                                    placeholder="e.g. 뜻밖의 행운"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Example Sentence</label>
                                <textarea
                                    value={formData.example}
                                    onChange={(e) => setFormData({ ...formData, example: e.target.value })}
                                    placeholder="Use it in a sentence..."
                                    rows={3}
                                />
                            </div>
                            <button type="submit" className="btn-primary full-width">Save Card</button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AddCardModal;
