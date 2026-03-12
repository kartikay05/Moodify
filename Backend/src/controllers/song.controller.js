const songModel = require("../models/song.model")
const storageService = require('../services/storage.service')
const id3 = require('node-id3')


async function uploadSong(req, res) {

    const songBuffer = req.file.buffer
    const { mood } = req.body

    const tags = id3.read(songBuffer)

    const [songFile, posterFile] = await Promise.all([
        storageService.uploadFile({
            buffer: songBuffer,
            filename: tags.title + ".mp3",
            folder: "Moodify/songs"
        }),
        storageService.uploadFile({
            buffer: tags?.image?.imageBuffer || null,
            filename: tags.title + ".jpeg",
            folder: "Moodify/songs"
        })
    ])

    const song = await songModel.create({
        url: songFile.url,
        posterUrl: posterFile.url,
        title: tags.title,
        mood: mood
    })

    res.status(201).json({
        message: "Song Uploaded successfully!",
        song
    })
}

async function getSong(req, res) {
    const { mood } = req.query;

    const song = await songModel.findOne({
        mood
    })

    res.status(200).json({
        message: "song fetched accordingly!",
        song
    })
}


module.exports = { uploadSong, getSong }