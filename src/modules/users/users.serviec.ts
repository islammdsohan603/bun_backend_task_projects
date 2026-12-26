import * as usersRepository from "./users.repository"

export const findAll = () => {
	return usersRepository.findAllUsers()
}
