import { faker } from '@faker-js/faker';

export const generateContactData = () => {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.string.numeric({ length: { min: 11, max: 21 } }),
    subject: faker.lorem.words(3),
    description: faker.lorem.sentences(3) 
  };
};