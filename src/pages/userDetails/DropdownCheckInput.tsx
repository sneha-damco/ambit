import { useEffect, useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import ListItemText from '@mui/material/ListItemText';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserRoleAction } from '../../store/action-creators/loginActions';

const ITEM_HEIGHT = 38;
const ITEM_PADDING_TOP = 2;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 3 + ITEM_PADDING_TOP,
      width: 120,
    },
  },
};

const roleMap: Record<string, number> = {
  Admin: 3,
  Reviewer: 2,
  User: 1,
};

const reverseRoleMap = Object.fromEntries(Object.entries(roleMap).map(([key, value]) => [value, key]));

const names = Object.keys(roleMap); // ['User', 'Reviewer', 'Admin']

interface Props {
  username: string;
}

export default function MultipleSelectCheckmarks({ username }: Props) {
  const dispatch = useDispatch();

  // Fetch roles for the current user from Redux (as IDs)
  const userRoleIds = useSelector(
    (state: any) => state.allUsers.users.message.find((user: any) => user.username === username)?.roles || []
  );

  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);

  const sortRolesByPriority = (roles: string[]) => {
    return roles.sort((a, b) => {
      const aPriority = roleMap[a] || 0;
      const bPriority = roleMap[b] || 0;
      return aPriority - bPriority; // Ascending order: User (1) -> Reviewer (2) -> Admin (3)
    });
  };

  // Convert role IDs from Redux to role names when component loads or updates
  useEffect(() => {
    if (userRoleIds && userRoleIds.length > 0) {
      const roleNames = userRoleIds.map((id: number) => reverseRoleMap[id]).filter((name: any) => name); // avoid undefined

      // Sort the roles in ascending order before setting state
      const sortedRoleNames = sortRolesByPriority(roleNames);
      setSelectedRoles(sortedRoleNames);
    } else {
      setSelectedRoles([]);
    }
  }, [userRoleIds]);

  const handleChange = async (event: SelectChangeEvent<typeof selectedRoles>) => {
    const {
      target: { value },
    } = event;

    const newSelection = typeof value === 'string' ? value.split(',') : value;

    // Sort the new selection in ascending order based on role priority
    const sortedSelection = sortRolesByPriority(newSelection);
    setSelectedRoles(sortedSelection);

    const selectedRoleIds = sortedSelection
      .map((roleName) => roleMap[roleName.trim()])
      .filter((id): id is number => id !== undefined);

    if (selectedRoleIds.length > 0 && username) {
      try {
        await dispatch(updateUserRoleAction({ username, roles: selectedRoleIds }) as any);
      } catch (error) {
        console.error('Error updating roles:', error);
      }
    }
  };

  return (
    <FormControl
      sx={{
        m: 0,
        width: '100%',
        minWidth: '100px',
        height: '32px',
        '.MuiInputBase-root': {
          height: '32px',
          fontSize: '0.75rem',
          padding: '0 8px',
        },
        '.MuiSelect-select': {
          padding: '4px 0',
          display: 'flex',
          alignItems: 'center',
        },
        '.MuiOutlinedInput-notchedOutline': {
          borderColor: '#ccc',
        },
      }}
      size='small'
    >
      <Select
        multiple
        value={selectedRoles}
        onChange={handleChange}
        renderValue={(selected) => selected.join(', ')}
        MenuProps={MenuProps}
        sx={{ fontSize: '14px', color: '#4a4a4a' }}
      >
        {names
          .filter((name) => name !== 'User') //  This hides already selected roles
          .map((name) => (
            <MenuItem key={name} value={name}>
              <Checkbox checked={selectedRoles.includes(name)} sx={{ p: 0.5 }} />
              <ListItemText primary={name} primaryTypographyProps={{ fontSize: '12px' }} />
            </MenuItem>
          ))}
      </Select>
    </FormControl>
  );
}
