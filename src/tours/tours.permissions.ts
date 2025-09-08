import { Permissions, Actions } from 'nest-casl';
import { Roles } from '../common/app.roles';
import { Tour } from './entities/tour.entity';

export const permissions: Permissions<Roles, Tour, Actions> = {
  editor({ can }) {
    can(Actions.create, Tour);
    can(Actions.read, Tour);
    can(Actions.update, Tour);
  },
};
