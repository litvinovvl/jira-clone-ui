import React, { useState, useEffect } from 'react';
import {
  Grid, Paper, IconButton, Typography, DialogActions, Button,
} from '@material-ui/core';
import BackspaceIcon from '@material-ui/icons/Backspace';
import CreateIcon from '@material-ui/icons/Create';
import AddBoxIcon from '@material-ui/icons/AddBox';
import withRemoteConnection from '../HOC/withRemoteConnection';
import CardService from '../../services/Cards';
import CategoryService from '../../services/Categories';
import CardModal from './CardModal';
import CardInput from './CardInput';

import './style.css';

const Card = withRemoteConnection(({ performRemoteAction }) => {
  const [cards, setCards] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState({});
  const [balance, setBalance] = useState(0);

  const service = new CardService();
  const categoryService = new CategoryService();

  const load = async () => {
    const userCards = await service.getUserCards();
    const userCategories = await categoryService.getUserCategories();
    const cardBalance = await service.getBalance();

    setCards(userCards);
    setCategories(userCategories);
    setBalance(cardBalance.sum || 0);
  };

  const deleteCard = async (id) => {
    await service.deleteCard(id);
    await load();
  };

  const addCard = async (inputValues) => {
    // eslint-disable-next-line max-len
    await service.addCard({ ...inputValues, name: inputValues.name.trim(), category_id: inputValues.categoryId });
    await load();
  };

  const updateCard = async (data) => {
    await service.updateCard({ ...data });
    await load();
  };

  const handleDelete = (id) => {
    performRemoteAction(deleteCard.bind(null, id));
  };

  const handleAdd = (data) => {
    performRemoteAction(addCard.bind(null, data));
  };

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleUpdate = (data) => {
    performRemoteAction(updateCard.bind(null, data));
    toggleModal();
  };

  const handleModalData = (data) => {
    setModalData(data);
  };

  useEffect(load, []);

  const getCardItem = ({
    id, name, cost, date, category_id: categoryId, categoryName,
  }) => (
    <Grid item xs={6} key={id}>
      <Paper className="cards">
        <div className="card-detail">
          <div className="card-main">
            <Typography variant="h5">{name}</Typography>
            <Typography variant="h5" className={cost > 0 ? 'card-cost-pos' : 'card-cost-neg'}>{cost}</Typography>
          </div>

          <div className="card-meta">
            <Typography variant="subtitle1">
              {categoryName}
            </Typography>
            <Typography variant="subtitle1">{new Date(date).toDateString()}</Typography>
          </div>
        </div>
        <div className="card-btns">
          <IconButton
            className="cards-update-btn"
            onClick={() => {
              toggleModal();
              handleModalData({
                name, cost, date, categoryId, id,
              });
            }}
          >
            <CreateIcon />
          </IconButton>
          <IconButton className="cards-delete-btn" onClick={() => handleDelete(id)}>
            <BackspaceIcon />
          </IconButton>
        </div>
      </Paper>
    </Grid>
  );

  const renderGridControls = (handleSubmit) => (
    <IconButton className="cards-add-btn" onClick={handleSubmit}>
      <AddBoxIcon />
    </IconButton>
  );
  const renderModalControls = (handleSubmit) => (
    <DialogActions>
      <Button onClick={toggleModal} color="primary">
        Cancel
      </Button>
      <Button onClick={handleSubmit} color="primary">
        Save
      </Button>
    </DialogActions>
  );

  return (
    <>
      {isModalOpen && (
        <CardModal
          modalData={modalData}
          categories={categories}
          isOpen={isModalOpen}
          toggleModal={toggleModal}
          updateCard={updateCard}
          renderControls={renderModalControls}
          handleUpdate={handleUpdate}
        />
      )}
      <div className="cards-wrapper">
        <div className="card-input-container">
          <CardInput
            categories={categories}
            renderControls={renderGridControls}
            handleAdd={handleAdd}
          />
        </div>
        <div>
          <Typography variant="h4" className={balance > 0 ? 'card-cost-pos' : 'card-cost-neg'}>
            Balance:
            {' '}
            {balance}
          </Typography>
        </div>
        <Grid container spacing={2} className="caregories-container">
          {cards.map((el) => getCardItem(el))}
        </Grid>
      </div>
    </>
  );
});

export default Card;
