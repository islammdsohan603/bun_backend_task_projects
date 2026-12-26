import * as usersRepository from "./users.repository"

export const findAll = () => {
	return usersRepository.findAllUsers()
}

export const findById = (id: number) => {
	return usersRepository.findById(id)
}
