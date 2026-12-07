import React from 'react';
import FileBase64 from 'react-file-base64';

export default class UploadImage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      files: {},
    };
  }

  getFiles(files) {
    this.setState({ files });
    if (typeof this.props.getImage === 'function') {
      this.props.getImage(files.base64);
    }
  }

  render() {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        <FileBase64 multiple={false} onDone={this.getFiles.bind(this)} />
        {this.state.files.base64 && (
          <img
            style={{
              maxWidth: '100%',
              marginTop: '12px',
            }}
            src={this.state.files.base64}
            alt='Uploaded preview'
          />
        )}
      </div>
    );
  }
}
