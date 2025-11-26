import React from 'react';
import {
  Dialog, DialogContent,
} from '@material-ui/core';

import withRemoteConnection from '../HOC/withRemoteConnection';
import CardInput from './CardInput';

import './style.css';

const CardModal = withRemoteConnection(({
  categories, modalData, isOpen, toggleModal, renderControls, handleUpdate,
}) => (
  <Dialog open={isOpen} onClose={() => toggleModal()}>
    <DialogContent className="card-modal-body">
      <CardInput
        categories={categories}
        defaultData={modalData}
        renderControls={renderControls}
        handleUpdate={handleUpdate}
        mode="UPDATE"
      />
    </DialogContent>
  </Dialog>
));

export default CardModal;
