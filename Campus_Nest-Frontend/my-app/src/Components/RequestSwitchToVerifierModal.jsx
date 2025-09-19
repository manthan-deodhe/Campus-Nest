import React from 'react';
import { Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter, ModalBody, ModalCloseButton, Button } from '@chakra-ui/react';

const RequestSwitchToVerifierModal = ({ isOpen, onClose, onConfirm }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
                <ModalHeader>Switch to Verifier</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    Are you sure you want to request to switch to verifier?
                </ModalBody>
                <ModalFooter>
                    <Button colorScheme='blue' mr={3} onClick={onConfirm}>
                        Confirm
                    </Button>
                    <Button variant='ghost' onClick={onClose}>
                        Cancel
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default RequestSwitchToVerifierModal;
