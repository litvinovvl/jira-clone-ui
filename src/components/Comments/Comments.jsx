import React, { useEffect, useState } from 'react';
import {
  Grid, Button, Card, Avatar, Typography, IconButton,
} from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import CreateOutlinedIcon from '@material-ui/icons/CreateOutlined';

import AddCommentModal from '../AddCommentModal';
import ProjectsService from '../../services/Projects';
import { useUserContext } from '../../contexts/userContext';

import useStyles from './styles';

const Comments = ({
  task, project, board, users,
}) => {
  const { user: { user: currentUser } } = useUserContext();
  const [comments, setComments] = useState(null);
  const [openedComment, setOpenedComment] = useState(null);
  const [commentModal, setCommentModal] = useState(false);
  const classes = useStyles();
  const projectsService = new ProjectsService();

  useEffect(async () => {
    const fetchedComments = await projectsService.getComments(project.id, board.id, task.id);

    setComments(fetchedComments);
  }, []);

  const openCommentModal = (comment) => () => {
    setOpenedComment(comment);
    setCommentModal(true);
  };

  const closeCommentModal = () => {
    setCommentModal(false);
    setOpenedComment(null);
  };

  const editComment = async (values) => {
    const updatedComment = await projectsService.updateComment(
      project.key, board.id, task.id, openedComment.id, values,
    );

    setComments(
      comments.map((comment) => (comment.id === updatedComment.id ? updatedComment : comment)),
    );
    closeCommentModal();
  };

  const addComment = async (values) => {
    const newComment = await projectsService.addComment(project.key, board.id, task.id, values);

    setComments([...comments, newComment]);
    closeCommentModal();
  };

  return (
    <Grid container direction="column" alignItems="center" className={classes.commentsConteainer}>
      <Button
        className={classes.addCommentBtn}
        variant="contained"
        color="primary"
        onClick={openCommentModal(null)}
      >
        Add comment
      </Button>
      {comments && !comments.length ? <Alert severity="warning">There are no comments for this task yet</Alert> : (
        <>
          {comments && comments.map((comment) => (
            <Card elevation={3} className={classes.comment}>
              <Grid container alignItems="center">
                <Avatar
                  src={users.find((user) => user.id === comment.user_id)}
                  className={classes.userAvatar}
                />
                <Typography variant="body1" className={classes.commentMessage}>{comment.comment}</Typography>
                {currentUser.id === comment.user_id && (
                  <IconButton onClick={openCommentModal(comment)}>
                    <CreateOutlinedIcon />
                  </IconButton>
                )}
              </Grid>
            </Card>
          ))}
        </>
      )}
      <AddCommentModal
        comment={openedComment}
        isOpen={commentModal}
        onClose={closeCommentModal}
        onSubmit={openedComment ? editComment : addComment}
      />
    </Grid>
  );
};

export default Comments;
