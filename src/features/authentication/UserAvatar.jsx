import styled from "styled-components";
import {useUser} from "./useUser.js";

const StyledUserAvatar = styled.div`
  display: flex;
  gap: 1.2rem;
  align-items: center;
  font-weight: 500;
  font-size: 1.4rem;
  color: var(--color-grey-600);
`;

const Avatar = styled.img`
  display: block;
  width: 4rem;
  width: 3.6rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  outline: 2px solid var(--color-grey-100);
`;

function UserAvatar() {
  // 📌 We need to get the current user, So then it's great that we already created
  // our custom hook for that, so we can just get the user from useUser.js
  const {user} = useUser()

  // 📌 : In this case avatar is just an empty string "" and it will always
  // be can empty string for new users, And so by default,
  // We want to now display img from public folder

  const {fullName, avatar} = user.user_metadata;
  return (
    <StyledUserAvatar>
      <Avatar
        src={avatar || "default-user.jpg"}
        alt={`Avatar of ${fullName}`}
      />
      <span>{fullName}</span>
    </StyledUserAvatar>
  )
}

export default UserAvatar;